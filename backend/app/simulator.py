import random

from app.models import BallState, MatchState, MatchStatistics, RobotState, ScoreState


FIELD_X_LIMIT = 4.5
FIELD_Y_LIMIT = 3.0
MAX_ROBOT_SPEED = 0.11
MAX_BALL_SPEED = 0.07
GOALKEEPER_X = {
    "blue": -4.05,
    "red": 4.05,
}
DEFENDER_BASE_X = {
    "blue": -1.9,
    "red": 1.9,
}


class RobotSimulator:
    def __init__(self) -> None:
        self.robots = [
            RobotState(
                id=1,
                team="blue",
                role="striker",
                x=2.0,
                y=1.0,
                vx=0.0,
                vy=0.0,
                battery=100,
            ),
            RobotState(
                id=2,
                team="blue",
                role="defender",
                x=1.0,
                y=0.0,
                vx=0.0,
                vy=0.0,
                battery=100,
            ),
            RobotState(
                id=3,
                team="blue",
                role="goalkeeper",
                x=-3.5,
                y=0.0,
                vx=0.0,
                vy=0.0,
                battery=100,
            ),
            RobotState(
                id=4,
                team="red",
                role="striker",
                x=-2.0,
                y=-1.0,
                vx=0.0,
                vy=0.0,
                battery=100,
            ),
            RobotState(
                id=5,
                team="red",
                role="defender",
                x=-1.0,
                y=0.0,
                vx=0.0,
                vy=0.0,
                battery=100,
            ),
            RobotState(
                id=6,
                team="red",
                role="goalkeeper",
                x=3.5,
                y=0.0,
                vx=0.0,
                vy=0.0,
                battery=100,
            ),
        ]
        self.ball = BallState(x=0.0, y=0.0, vx=0.03, vy=0.02)
        self.match = MatchState(
            time=0,
            phase="playing",
            score=ScoreState(blue=0, red=0),
        )
        self.tick_count = 0

    def update(self) -> dict[str, object]:
        self.ball = self._update_ball()
        updated_robots: list[RobotState] = []

        for robot in self.robots:
            target_x, target_y = self._target_for(robot)
            vx, vy = self._velocity_toward(robot.x, robot.y, target_x, target_y)
            x = self._clamp(robot.x + vx, -4.5, 4.5)
            y = self._clamp(robot.y + vy, -3.0, 3.0)
            battery = max(0, robot.battery - random.choice([0, 0, 0, 0, 1]))

            updated_robots.append(
                robot.model_copy(
                    update={
                        "x": round(x, 3),
                        "y": round(y, 3),
                        "vx": round(vx, 3),
                        "vy": round(vy, 3),
                        "battery": battery,
                    }
                )
            )

        self.robots = updated_robots
        self.tick_count += 1
        self.match = self.match.model_copy(update={"time": self.tick_count // 10})

        return {
            "robots": self.robots,
            "ball": self.ball,
            "match": self.match,
        }

    def get_statistics(self) -> MatchStatistics:
        robots_tracked = len(self.robots)
        total_battery = sum(robot.battery for robot in self.robots)
        average_battery = total_battery / robots_tracked if robots_tracked else 0
        ball_speed = (self.ball.vx**2 + self.ball.vy**2) ** 0.5

        return MatchStatistics(
            robots_tracked=robots_tracked,
            average_battery=round(average_battery, 1),
            ball_speed=round(ball_speed, 3),
            match_time=self.match.time,
            score=self.match.score,
            phase=self.match.phase,
        )

    def _update_ball(self) -> BallState:
        vx = self.ball.vx + random.uniform(-0.015, 0.015)
        vy = self.ball.vy + random.uniform(-0.015, 0.015)
        vx, vy = self._limit_velocity(vx, vy, MAX_BALL_SPEED)

        x = self.ball.x + vx
        y = self.ball.y + vy

        if x <= -FIELD_X_LIMIT or x >= FIELD_X_LIMIT:
            vx = -vx
        if y <= -FIELD_Y_LIMIT or y >= FIELD_Y_LIMIT:
            vy = -vy

        return BallState(
            x=round(self._clamp(x, -FIELD_X_LIMIT, FIELD_X_LIMIT), 3),
            y=round(self._clamp(y, -FIELD_Y_LIMIT, FIELD_Y_LIMIT), 3),
            vx=round(vx, 3),
            vy=round(vy, 3),
        )

    def _target_for(self, robot: RobotState) -> tuple[float, float]:
        if robot.role == "striker":
            return self.ball.x, self.ball.y

        if robot.role == "defender":
            base_x = DEFENDER_BASE_X[robot.team]
            target_x = (base_x + self.ball.x) / 2
            if robot.team == "blue":
                target_x = self._clamp(target_x, -3.5, -0.4)
            else:
                target_x = self._clamp(target_x, 0.4, 3.5)

            target_y = self._clamp(self.ball.y * 0.65, -2.1, 2.1)
            return target_x, target_y

        target_x = GOALKEEPER_X[robot.team]
        target_y = self._clamp(self.ball.y, -1.15, 1.15)
        return target_x, target_y

    def _velocity_toward(
        self,
        current_x: float,
        current_y: float,
        target_x: float,
        target_y: float,
    ) -> tuple[float, float]:
        dx = target_x - current_x
        dy = target_y - current_y
        return self._limit_velocity(dx, dy, MAX_ROBOT_SPEED)

    @staticmethod
    def _limit_velocity(vx: float, vy: float, max_speed: float) -> tuple[float, float]:
        speed = (vx**2 + vy**2) ** 0.5
        if speed <= max_speed:
            return vx, vy

        scale = max_speed / speed
        return vx * scale, vy * scale

    @staticmethod
    def _clamp(value: float, minimum: float, maximum: float) -> float:
        return max(minimum, min(value, maximum))

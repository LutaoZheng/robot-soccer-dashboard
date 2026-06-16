import { useEffect, useMemo, useState } from "react";
import * as d3 from "d3";
import type { BallState, RobotState } from "../types/robot";

type SoccerFieldProps = {
  ball: BallState | null;
  robots: RobotState[];
};

type FieldPoint = {
  x: number;
  y: number;
};

type TrajectoryByRobotId = Record<number, FieldPoint[]>;

const FIELD_WIDTH = 9;
const FIELD_HEIGHT = 6;
const ROBOT_RADIUS = 0.13;
const BALL_RADIUS = 0.09;
const MAX_TRAJECTORY_POINTS = 30;

const X_DOMAIN: [number, number] = [-4.5, 4.5];
const Y_DOMAIN: [number, number] = [-3, 3];

function getRobotColor(team: RobotState["team"]) {
  return team === "blue" ? "#1d4ed8" : "#dc2626";
}

function SoccerField({ ball, robots }: SoccerFieldProps) {
  const [trajectories, setTrajectories] = useState<TrajectoryByRobotId>({});

  const xScale = useMemo(
    () => d3.scaleLinear().domain(X_DOMAIN).range([0, FIELD_WIDTH]),
    [],
  );
  const yScale = useMemo(
    () => d3.scaleLinear().domain(Y_DOMAIN).range([FIELD_HEIGHT, 0]),
    [],
  );

  const lineGenerator = useMemo(
    () =>
      d3
        .line<FieldPoint>()
        .x((point) => xScale(point.x))
        .y((point) => yScale(point.y))
        .curve(d3.curveLinear),
    [xScale, yScale],
  );

  useEffect(() => {
    if (robots.length === 0) {
      return;
    }

    setTrajectories((currentTrajectories) => {
      const nextTrajectories: TrajectoryByRobotId = { ...currentTrajectories };

      for (const robot of robots) {
        const previousPoints = nextTrajectories[robot.id] ?? [];
        nextTrajectories[robot.id] = [
          ...previousPoints,
          { x: robot.x, y: robot.y },
        ].slice(-MAX_TRAJECTORY_POINTS);
      }

      return nextTrajectories;
    });
  }, [robots]);

  return (
    <svg
      className="soccer-field"
      role="img"
      aria-label="2D robot soccer field"
      viewBox={`0 0 ${FIELD_WIDTH} ${FIELD_HEIGHT}`}
    >
      <rect className="field-surface" width={FIELD_WIDTH} height={FIELD_HEIGHT} />
      <rect
        className="field-line"
        x="0.08"
        y="0.08"
        width={FIELD_WIDTH - 0.16}
        height={FIELD_HEIGHT - 0.16}
      />

      <line
        className="field-line"
        x1={FIELD_WIDTH / 2}
        y1="0.08"
        x2={FIELD_WIDTH / 2}
        y2={FIELD_HEIGHT - 0.08}
      />
      <circle
        className="field-line"
        cx={FIELD_WIDTH / 2}
        cy={FIELD_HEIGHT / 2}
        r="0.75"
      />
      <circle
        className="field-mark"
        cx={FIELD_WIDTH / 2}
        cy={FIELD_HEIGHT / 2}
        r="0.035"
      />

      <rect className="field-line" x="0.08" y="1.6" width="1.05" height="2.8" />
      <rect
        className="field-line"
        x={FIELD_WIDTH - 1.13}
        y="1.6"
        width="1.05"
        height="2.8"
      />
      <rect className="goal-box" x="-0.22" y="2.2" width="0.3" height="1.6" />
      <rect
        className="goal-box"
        x={FIELD_WIDTH - 0.08}
        y="2.2"
        width="0.3"
        height="1.6"
      />

      {ball ? (
        <circle
          className="ball-marker"
          cx={xScale(ball.x)}
          cy={yScale(ball.y)}
          r={BALL_RADIUS}
        />
      ) : null}

      {robots.map((robot) => {
        const trajectory = trajectories[robot.id] ?? [];
        const path = lineGenerator(trajectory);

        return path ? (
          <path
            className="robot-trajectory"
            d={path}
            key={`trajectory-${robot.id}`}
            stroke={getRobotColor(robot.team)}
          />
        ) : null;
      })}

      {robots.map((robot) => {
        const point = {
          x: xScale(robot.x),
          y: yScale(robot.y),
        };

        return (
          <g className="robot-marker" key={robot.id}>
            <circle
              cx={point.x}
              cy={point.y}
              r={ROBOT_RADIUS}
              fill={getRobotColor(robot.team)}
            />
            <text x={point.x + 0.18} y={point.y - 0.16}>
              {robot.id} {robot.role}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default SoccerField;

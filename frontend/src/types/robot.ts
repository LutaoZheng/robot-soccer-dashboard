export type Team = "blue" | "red";
export type Role = "striker" | "defender" | "goalkeeper";

export type RobotState = {
  id: number;
  team: Team;
  role: Role;
  x: number;
  y: number;
  vx: number;
  vy: number;
  battery: number;
};

export type BallState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

export type MatchState = {
  time: number;
  phase: "playing";
  score: {
    blue: number;
    red: number;
  };
};

export type RobotStreamMessage = {
  robots: RobotState[];
  ball: BallState;
  match: MatchState;
};

export type MatchStatistics = {
  robots_tracked: number;
  average_battery: number;
  ball_speed: number;
  match_time: number;
  score: {
    blue: number;
    red: number;
  };
  phase: "playing";
};

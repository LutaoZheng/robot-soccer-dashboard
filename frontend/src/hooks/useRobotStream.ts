import { useEffect, useState } from "react";
import type {
  BallState,
  MatchState,
  RobotState,
  RobotStreamMessage,
} from "../types/robot";

type ConnectionStatus = "connecting" | "connected" | "disconnected" | "error";

export function useRobotStream() {
  const [robots, setRobots] = useState<RobotState[]>([]);
  const [ball, setBall] = useState<BallState | null>(null);
  const [match, setMatch] = useState<MatchState | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>("connecting");
  const [messageCount, setMessageCount] = useState(0);

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:8000/ws/robots");

    socket.onopen = () => {
      setStatus("connected");
    };

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data) as RobotStreamMessage;
      setRobots(message.robots);
      setBall(message.ball);
      setMatch(message.match);
      setMessageCount((current) => current + 1);
    };

    socket.onerror = () => {
      setStatus("error");
    };

    socket.onclose = () => {
      setStatus("disconnected");
    };

    return () => {
      socket.close();
    };
  }, []);

  return { ball, match, messageCount, robots, status };
}

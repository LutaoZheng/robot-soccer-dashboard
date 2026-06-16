import asyncio

from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from app.state import simulator


router = APIRouter()


@router.websocket("/ws/robots")
async def stream_robot_states(websocket: WebSocket) -> None:
    await websocket.accept()

    try:
        while True:
            state = simulator.update()
            await websocket.send_json(
                {
                    "robots": [
                        robot.model_dump() for robot in state["robots"]
                    ],
                    "ball": state["ball"].model_dump(),
                    "match": state["match"].model_dump(),
                }
            )
            await asyncio.sleep(0.1)
    except WebSocketDisconnect:
        return

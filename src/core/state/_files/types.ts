export type TActionWithouPayload<State> = (params: { state: State }) => State;

export type TAction<State, Payload> = (params: { state: State; payload: Payload }) => State;

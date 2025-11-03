import { create } from "zustand";

interface EventStore {
	isOpen: boolean;
	toggleOpen: VoidFunction;
}

const eventStore = create<EventStore>((set, get) => ({
	isOpen: true,
	toggleOpen: () => set({ isOpen: !get().isOpen }),
}));

export { eventStore };

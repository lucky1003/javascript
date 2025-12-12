const EventEmitter = {
    events: {},
 
    on(eventName, callback) {
        if (!this.events[eventName]) {
            this.events[eventName] = [];
        }
        this.events[eventName].push(callback);
    },
 
    emit(eventName, data) {
        if (this.events[eventName]) {
            this.events[eventName].forEach(callback => callback(data));
        }
    },
 
   
    off(eventName) {
        delete this.events[eventName];
    }
};
EventEmitter.on("taskAdded", (task) => {
    console.log("New task:", task);
});
 
EventEmitter.emit("taskAdded", { id: 101, title: "Study CAPM" });
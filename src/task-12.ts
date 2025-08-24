function sendDoneStatus(callback: (param: string) => void):void {
  callback("done");
}

console.log(sendDoneStatus);
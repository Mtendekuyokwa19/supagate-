let timeouts: any = [];
let studytime = 1500;
export function timer(
  time: number,
  printTime: Function,
  typeofsession: "study" | "break",
  terminate: boolean = false,
  managesession: Function,
  sessionNumber?: number,
) {
  let i = 0;
  console.log(typeofsession, sessionNumber);
  if (!terminate) {
    while (i != time) {
      let run = setTimeout(() => {
        time -= 1;
        if (time == 0) {
          timeconvertor(
            typeofsession == "study"
              ? (sessionNumber as number) > 3
                ? 1200
                : 300
              : studytime,
            printTime,
          );
          typeofsession == "break" ? managesession() : "";
        } else {
          timeconvertor(time, printTime);
        }
      }, i * 1000);
      timeouts.push(run);
      i++;
    }
    i = 0;
  } else {
    for (let time of timeouts) {
      clearTimeout(time);
    }
    timeouts = [];
    timeconvertor(studytime, printTime);
  }
}

function timeconvertor(time: number, printTime: Function) {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  printTime({ minutes, seconds });
}

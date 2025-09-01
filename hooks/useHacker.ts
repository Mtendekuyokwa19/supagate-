async function getStories() {
  let stories = await fetch(
    "https://hacker-news.firebaseio.com/v0/topstories.json",
  );
  return stories.json();
}
export function postDetails(setStories: Function) {
  getStories()
    .then(async (result) => {
      let stories: any[] = [];
      for (let i = 0; i < 10; i++) {
        let story = await fetch(
          `https://hacker-news.firebaseio.com/v0/item/${result[i]}.json`,
        );
        story.json().then((answer) => stories.push(answer));
      }

      return stories;
    })
    .then((stories) => {
      setStories(stories);
      console.log(stories);
    });
}

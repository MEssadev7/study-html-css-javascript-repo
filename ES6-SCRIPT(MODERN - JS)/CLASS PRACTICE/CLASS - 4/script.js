const myPromise = new Promise((resolve, reject) => {
  const success = true;
  if (success == true) {
    resolve("operation successfull!");
  } else {
    reject("operation went wrong!");
  }
});

myPromise
  .then((result) => console.log(result))
  .catch((error) => console.log(error))
  .finally((finaly) => console.log(finaly));

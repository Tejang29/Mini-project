const obj = {
  INn: "India",
  US: "United States of America",
  FR: "France"
};

for (const key in obj) {
  console.log(`${key} in ${obj[key]}`);
}

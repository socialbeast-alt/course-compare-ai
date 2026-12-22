// Sample data: these courses are invented. Replace with real ones you are allowed to use.
const COURSES = [
  {name:"Python First Steps", level:"beginner", topics:["python","basics"], price:0, hours:20, rating:4.4},
  {name:"Web Foundations", level:"beginner", topics:["html","css","javascript","web"], price:15, hours:40, rating:4.6},
  {name:"Data Analysis with Python", level:"intermediate", topics:["python","data","pandas"], price:40, hours:35, rating:4.7},
  {name:"React in Practice", level:"intermediate", topics:["react","javascript","web"], price:30, hours:25, rating:4.3},
  {name:"Machine Learning Projects", level:"advanced", topics:["python","machine learning","data"], price:80, hours:60, rating:4.8}
];
if (typeof module !== "undefined") module.exports = COURSES;

// const heading = React.createElement("h2", {id:"heading"}, "Hello World from React"); // React element
// console.log(heading,"heading");
// const root = ReactDOM.createRoot(document.getElementById("root"));
// console.log(root,"root");
// root.render(heading);
// console.log(root.render(heading),"rendered heading");

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    React.createElement("h1", { id: "heading" }, "Hello World from React"),
    React.createElement("h2", { id: "heading" }, "Hello World from React")
  ),
  React.createElement(
    "div",
    { id: "child2" },
    React.createElement("h3", { id: "heading2" }, "Hello World from React 2")
  ),
  React.createElement(
    "div",
    { id: "child2" },
    React.createElement("h3", { id: "heading2" }, "Hello World from React 2")
  )
);

console.log(parent, "parent");
const root = ReactDOM.createRoot(document.getElementById("root"));
console.log(root, "root");
root.render(parent);
console.log(root.render(parent), "rendered parent");

const ul = React.createElement("ul", { id: "unordered-list" }, [
  React.createElement("li", null, "Item 1"),
  React.createElement("li", null, "Item 2"),
  React.createElement("li", null, "Item 3"),
]);

const root2 = ReactDOM.createRoot(document.getElementById("list-root"));
root2.render(ul);
console.log(root2.render(ul), "rendered ul");

const htmlheading = document.createElement("h1");
htmlheading.innerHTML = "Hello World from HTML";
const listroot = document.getElementById("list-root");
listroot.appendChild(htmlheading);

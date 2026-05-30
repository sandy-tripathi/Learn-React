/*
<div id="parent" >
        <div id="child">
            <h1></h1>
        </div>
</div>
*/

const parent = React.createElement("div", { id: "parent" }, React.createElement("div", { id: "child" }, React.createElement("h1", {}, "I am the third child ")));
// this react element will be an object  for browser to understand in get converted into html tag while it gets render into the DOM



// const heading = React.createElement("h1", { id: "heading" }, "hello world from react");

// here in the above object we can also add some attributes like className, id, etc. and we can also add some children to the element by passing them as the third argument to the createElement function.f

console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent)  
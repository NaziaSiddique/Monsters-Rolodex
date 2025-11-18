const Person = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", { key: "name" }, props.name),
    React.createElement("p", { key: "occupation" }, props.occupation),
  ]);
};

const App = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", { key: "title", className: "title" }, "React is Rendered!"),
    React.createElement(
      Person,
      { key: "hajar", name: "Hajar", occupation: "Pharmacist" },
      null
    ),
    React.createElement(
      Person,
      { key: "ibrahim", name: "Ibrahim", occupation: "Mechanical Engineer" },
      null
    ),
    React.createElement(
      Person,
      { key: "nusaybah", name: "Nusaybah", occupation: "Software Engineer" },
      null
    ),
  ]);
};

// ReactDOM.render(React.createElement(App), document.getElementById("root"));

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));
export const Logo = () => (
  <div
    className="transition-transform duration-300 cursor-pointer hover:scale-105 flex items-baseline"
    style={{
      fontSize: "2.5rem",
      letterSpacing: "-0.02em",
      textShadow: "rgba(0, 0, 0, 0.1) 0px 1px 2px",
      color: "rgb(0, 182, 127)",
    }}
  >
    <span style={{ fontFamily: "Pacifico, cursive", fontWeight: 100 }}>se</span>
    <span
      style={{
        fontFamily: "Poppins, sans-serif",
        fontWeight: 600,
        fontSize: "1.7rem",
        letterSpacing: "-0.2em",
        marginLeft: "0.2rem",
      }}
    >
      W
      <i
        style={{
          fontSize: "1.7rem",
          fontStyle: "italic",
          letterSpacing: "0em",
          marginLeft: "0.2rem"
        }}
      >
        N
      </i>
    </span>
    <span
      style={{
        fontFamily: "Poppins, sans-serif",
        fontWeight: 410,
        fontSize: "2.2rem",
        letterSpacing: "0em",
        // marginLeft: "0.2rem",
      }}
    >
      a.
    </span>
  </div>
);
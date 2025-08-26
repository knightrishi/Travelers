import "./features.css"

function Features() {
  return (
    <div className="featured">
        <div className="featuredItem">
          <img src="https://www.planetware.com/photos-large/IND/india-top-attractions-taj-mahal.jpg" alt="Taj Mahal" className="featuredImg"/>
        <div className="featuredTitles">
            <h1>Agra</h1>
            <h2>200+ stays</h2>
        </div>
        </div>

        <div className="featuredItem">
          <img src="https://www.planetware.com/photos-large/IND/india-top-attractions-amer-fort.jpg" alt="Amer Fort" className="featuredImg"/>
        <div className="featuredTitles">
            <h1>Jaipur</h1>
            <h2>300+ stays</h2>
        </div>
        </div>

        <div className="featuredItem">
          <img src="https://www.planetware.com/photos-large/IND/india-top-attractions-harmandir-sahib.jpg" alt="Golden Temple" className="featuredImg"/>
        <div className="featuredTitles">
            <h1>Golden Temple-Amritsar</h1>
            <h2>100+ stays</h2>
        </div>
        </div>

    </div>
  )
}

export default Features

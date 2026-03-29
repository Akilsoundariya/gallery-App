import one from "../assets//images/p1.jpg"
import two from "../assets//images/p2.jpg"
import three from "../assets//images/p3.jpg"
import four from "../assets//images/p4.jpg"
import fve from "../assets//images/p5.jpg"
import sx from "../assets//images/p6.jpg"
import seven from "../assets//images/p7.jpg"
import eght from "../assets//images/p8.jpg"

function Container(){
    return(
        <div className="container">
        <h1 className="titlebar">Baby images</h1>
       
        <div className="container-images">
        <img src={one} alt="baby pic" height="200px" width="200px"></img>
        <img src={two} alt="baby pic" height="200px" width="200px"></img>
        <img src={three} alt="baby pic" height="200px" width="200px"></img>
        <img src={four} alt="baby pic" height="200px" width="200px"></img>
        <img src={fve} alt="baby pic" height="200px" width="200px"></img>
        <img src={sx} alt="baby pic" height="200px" width="200px"></img>
        <img src={seven} alt="baby pic" height="200px" width="200px"></img>
        <img src={eght} alt="baby pic" height="200px" width="200px"></img>
    </div>
    </div>

    )
    
}

export default Container
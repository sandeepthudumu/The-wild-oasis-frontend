import Spinner from "../components/Spinner";

export default  function loading(){
    return (
        <div  className="grid items-center justify-items-center">
            <Spinner/>
            <p  className="text-xl text-grey">loading cabin data....</p>
        </div>
    )
}
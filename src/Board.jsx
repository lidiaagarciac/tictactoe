export default function Board(props){
    return <div>
        {
          props.values.map((rowValues, index)=>{
            return <div>{rowValues[0]}</div>
          })
        }
      </div>
}
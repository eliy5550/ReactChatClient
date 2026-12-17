export default function MessageChannel(props){
    const messageClass = (props.username === props.message.user) ? "message myMessage" : "message";
    
    const date = props?.message?.time?.split('T')[0]
    const time = props?.message?.time?.split('Z')[0].split('T')[1].split('.')[0]



    return(
        <div className={messageClass}>
            ~<b>{props.message.user}</b><br></br>
            {props.message.message}<br></br>
            <small>{time} &#x2022; {date}  </small> <br></br>
        </div>
    )
}
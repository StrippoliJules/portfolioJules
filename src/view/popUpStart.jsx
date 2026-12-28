export default function PopUpStart({visible, onAccept, onRefuse}) {
    if(!visible) return null;

    return(
        <div className ="overlay">
            <div className ="box">
                <p> Accepter la musique </p>
                <button onClick={onAccept}> Accepter </button>
                <button onClick={onRefuse}> Refuser </button>
            </div>
        </div>
    );
}
import { useState } from "react"

export const Player = ({ initialName, symbol }: { initialName: string; symbol: string }) => {
    
    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false); 

    const handleEdit = () => {
        setIsEditing((editing) => !editing);
    }

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPlayerName(event.target.value);
    }   

  return (
    <li>
        <span className="Player">
            {isEditing ? (
                <input type="text" required value={playerName} onChange={handleChange} />
            ) : (
                <span className="player-name">{playerName}</span>
            )}

            <span className="player-symbol">{symbol}</span>
        </span>
        <button onClick={handleEdit}>{isEditing ? 'Save' : 'Edit'}</button>
    </li>
  )
    
}   
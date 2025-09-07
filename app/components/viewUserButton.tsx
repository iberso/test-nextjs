'use client';

interface ViewUserButtonProps {
    userId: number;
}

const ViewUserButton: React.FC<ViewUserButtonProps> = ({userId})=>{
    const handleClick = ()=>{
        alert("USER ID SEKIAN: " + userId);
        return;
    }
    return (
        <>
        <button onClick={handleClick}>GET POST</button>
        </>
    )
}

export default ViewUserButton;
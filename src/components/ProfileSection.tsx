import profilePicture from '../assets/UNE 8.jpg';
import './profile-section.css';

export function ProfileSection () {
    return (
        <div className="profile-section">
            <div className="profile-picture"> 
                <img src={profilePicture} alt="Profile Picture" />
            </div>
            
            <h1 className="name"> Giovanni G A Silva </h1>
            <p className="description"> Software Developer - Learning REACT </p>
        </div>
    );
}
import React from 'react'
import { useLoaderData } from "react-router-dom";


const Profile = () => {
    const user = useLoaderData()
    return (
        <>
            <div className="profile-container">
                <img src={user.avatar_url} alt={user.login} />

                <h2>{user.name || user.login}</h2>

                <p className="bio">
                    {user.bio ? user.bio : "No bio available"}
                </p>

                <div className="stats">
                    <div>
                        <span>{user.followers}</span>
                        <p>Followers</p>
                    </div>

                    <div>
                        <span>{user.following}</span>
                        <p>Following</p>
                    </div>

                    <div>
                        <span>{user.public_repos}</span>
                        <p>Repos</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Profile
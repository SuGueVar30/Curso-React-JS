import { useState } from "react"

const TwitterFollowCard = ({ name, userName, photo }) => {
    const [isFollowing, setIsFollowing] = useState(false)
    
    const textButton = isFollowing ? 'Siguiendo' : 'Seguir'
    const buttonClassName = isFollowing ? 'tw-card-aside-button is-following' : 'tw-card-aside-button'

    const handleClick = () => {
        setIsFollowing(!isFollowing)
    }

    return (
        <article className='tw-card'>
            <header className='tw-card-header'>
                <img className='tw-card-header-avatar' src={photo} alt={userName} />
                <div className='tw-card-header-info'>
                    <strong className='tw-card-header-info-name'>{name}</strong>
                    <span className='tw-card-header-info-userName'>{userName}</span>
                </div>
            </header>
            <aside className='tw-card-aside'>
                <button
                    onClick={handleClick}
                    className={buttonClassName}>
                    {textButton}
                </button>
            </aside>
        </article>
    )
}

export default TwitterFollowCard
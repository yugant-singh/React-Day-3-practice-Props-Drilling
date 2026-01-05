import React from 'react'
import Button from './Button';

const Card = (props) => {
    
    const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    } 
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num;
  };

    
  return (
    <div className='cards'>
        <Button st={props.data.follow} />
       <div className="cover">
        <img src={props.data.coverImage} alt="" />
       </div>
       <div className="profile">
        <img src={props.data.profile} alt="" />
       </div>
      <div className="des">
         <h1>{props.data.fullName}</h1>
         <h3>{props.data.title}</h3>
         <p>{props.data.description}</p>
      </div>
      <div className="social">
        <div className="counts">
           <span>{formatNumber(props.data.likescount)}</span>
           <p>Likes</p>
        </div>
        <div className="counts">
           <span>{formatNumber(props.data.postscount)}</span>
           <p>Posts</p>
        </div>
        <div className="counts">
           <span>{formatNumber(props.data.views)}</span>
           <p>Views</p>
        </div>
      </div>
    </div>
  )
}

export default Card
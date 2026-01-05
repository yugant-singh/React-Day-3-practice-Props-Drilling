import React from 'react'
import Card from './components/Card'

const App = () => {
  const marvelUsers = [
    {
      fullName: "Tony Stark",
      profile: "https://i.pravatar.cc/150?img=12",
      coverImage: "https://picsum.photos/800/300?random=1",
      title: "Genius, Billionaire, Avenger",
      likescount: 9823450,
      postscount: 412,
      views: 54239821,
      description: "Inventor and creator of the Iron Man armor.",
      follow: true
    },
    {
      fullName: "Steve Rogers",
      profile: "https://i.pravatar.cc/150?img=13",
      coverImage: "https://picsum.photos/800/300?random=2",
      title: "The First Avenger",
      likescount: 823,
      postscount: 289,
      views: 41239811,
      description: "Symbol of courage and leadership.",
      follow: false
    },
    {
      fullName: "Thor Odinson",
      profile: "https://i.pravatar.cc/150?img=14",
      coverImage: "https://picsum.photos/800/300?random=3",
      title: "God of Thunder",
      likescount: 912334,
      postscount: 198,
      views: 38900123,
      description: "Asgardian prince and wielder of Mjölnir.",
      follow: true
    },
    {
      fullName: "Bruce Banner",
      profile: "https://i.pravatar.cc/150?img=15",
      coverImage: "https://picsum.photos/800/300?random=4",
      title: "The Incredible Hulk",
      likescount: 688912,
      postscount: 156,
      views: 30123456,
      description: "Scientist with unstoppable strength.",
      follow: false
    },
    {
      fullName: "Natasha Romanoff",
      profile: "https://i.pravatar.cc/150?img=16",
      coverImage: "https://picsum.photos/800/300?random=5",
      title: "Black Widow",
      likescount: 754221,
      postscount: 341,
      views: 29877231,
      description: "Elite spy and master fighter.",
      follow: true
    },
    {
      fullName: "Clint Barton",
      profile: "https://i.pravatar.cc/150?img=17",
      coverImage: "https://picsum.photos/800/300?random=6",
      title: "Hawkeye",
      likescount: 512334,
      postscount: 210,
      views: 22119876,
      description: "The sharpest archer alive.",
      follow: false
    },
    {
      fullName: "Peter Parker",
      profile: "https://i.pravatar.cc/150?img=18",
      coverImage: "https://picsum.photos/800/300?random=7",
      title: "Spider-Man",
      likescount: 1102344,
      postscount: 512,
      views: 62388122,
      description: "Friendly neighborhood superhero.",
      follow: true
    },
    {
      fullName: "T'Challa",
      profile: "https://i.pravatar.cc/150?img=19",
      coverImage: "https://picsum.photos/800/300?random=8",
      title: "Black Panther",
      likescount: 834551,
      postscount: 267,
      views: 35210987,
      description: "King of Wakanda.",
      follow: true
    },
    {
      fullName: "Wanda Maximoff",
      profile: "https://i.pravatar.cc/150?img=20",
      coverImage: "https://picsum.photos/800/300?random=9",
      title: "Scarlet Witch",
      likescount: 699876,
      postscount: 193,
      views: 28765432,
      description: "Master of chaos magic.",
      follow: false
    },
    {
      fullName: "Stephen Strange",
      profile: "https://i.pravatar.cc/150?img=21",
      coverImage: "https://picsum.photos/800/300?random=10",
      title: "Doctor Strange",
      likescount: 745332,
      postscount: 184,
      views: 33456789,
      description: "Sorcerer Supreme.",
      follow: true
    }
  ];
  return (
    <div className='main'>
      {marvelUsers.map(function (user) {
        return <Card data={user} />
      })}
    </div>
  )
}

export default App
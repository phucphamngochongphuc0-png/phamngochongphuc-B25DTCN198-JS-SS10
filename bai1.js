let players = {
    name: "Messi",
    pos: "Forward",
    age: 36,
    assists: 15,
    goals: 25,
};

 let showPlayerInfo = (players) => {
        console.log(`Tên: ${players.name}`);
        console.log(`Vị trí: ${players.pos}`);
        console.log(`Tuổi: ${players.age}`);
        console.log(`Bàn thắng mùa này: ${players.goals}`);
        console.log(`Tổng đóng góp: ${players.assists}`);

 
};

showPlayerInfo(players);

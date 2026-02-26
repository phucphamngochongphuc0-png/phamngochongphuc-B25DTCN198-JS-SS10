let player = {
    name: 'De Bruyne',
    pos: 'Midfielder',
    matchesPlayed: 35,
    assists: 25,
    goals: 8,
};

let addPerformanceScore = (player) => {
    let performance = (player.goals + player.assists) / player.matchesPlayed;
    performance = Number(performance.toFixed(2));
    player.performancePerMatch = performance;
    player.isKeyPlayer = player.performance >= 1.0; // hoặc 
    console.log(player); 
};

addPerformanceScore(player);









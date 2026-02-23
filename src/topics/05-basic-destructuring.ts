interface AudioPlayer {
    audioVolumen: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolumen: 90,
    songDuration: 36,
    song: "Con el coco rapado",
    details: {
        author: 'Cartel de Santa',
        year: 2010,
    }
}

const song = 'New song';

const { song: anotherSong, songDuration: duration } = audioPlayer;
const { author, year } = audioPlayer.details;

// console.log('Song: ', anotherSong);
// console.log('Duration: ', duration);
// console.log('Author: ', author);
// console.log('Year: ', year);

const [p1, p2, p3 = 'Not found']: string[] = ['trigo', 'cevada', 'avena'];

console.error('Tercer elemento: ', p3 );

export {};
class Tourney{
    title: string;
    description: string;
    startTime: Date;
    author: string;

    constructor(title: string, description: string, startTime: Date, author: string){
        this.title = title;
        this.description = description;
        this.startTime = startTime;
        this.author = author;
    }
}
export class DateUtils{
    static getConvertedDate(timer) {
        let[hours, mins, sec] = timer.split(":");
        let currentDate = new Date();
        let convertedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), parseInt(hours), parseInt(mins), parseInt(sec));
        return convertedDate;
    }
}
export class CommonUtils {

    static getCurrentDateTime() {
        return new Date().toISOString();
    }

    static getTimestamp() {
        return Date.now().toString();
    }

}
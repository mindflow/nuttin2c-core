import { ContainerFileData } from "containerbridge_v1";
import { Logger } from "coreutil_v1";

const LOG = new Logger("ProgressCallbackHandler");

export class ProgressCallbackHandler {

    /**
     * 
     * @param {ContainerFileData} file 
     */
    constructor(file) {
        /** @type {ContainerFileData} */
        this.file = file;
        this.file.uploadPercentage = 0;
        this.file.uploadComplete = false;
    }

    /**
     * 
     * @param {Number} percentage 
     */
    handle(percentage) {
        this.file.uploadPercentage = percentage;
    }

}
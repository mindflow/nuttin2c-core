import { Map, List, Logger, TypeId } from "coreutil_v1";
import { CanvasRoot } from "./canvasRoot.js";
import { HTML } from "../html/html.js";
import { BaseElement } from "../element/baseElement.js";
import { TextnodeElement } from "../element/textnodeElement.js";

const LOG = new Logger("CanvasStyles");

const styles = new Map();
const styleOwners = new Map();
const enabledStyles = new List();

export class CanvasStyles {

    static setStyle(type, source) {
        const name = TypeId.get(type);
        if(styles.contains(name)) {
            styles.get(name).setChild(new TextnodeElement(source.getStylesSource()));
        } else {
            /** @type {BaseElement} */
            let styleElement = HTML.custom("style");
            styleElement.setAttributeValue("id",name);
            styleElement.setChild(new TextnodeElement(source.getStylesSource()));
            styles.set(name, styleElement);
        }
    }

    static removeStyle(type) {
        const name = TypeId.get(type);
        if(enabledStyles.contains(name)) {
            enabledStyles.remove(name);
            CanvasRoot.removeElement(name);
        }
        if(styles.contains(name)) {
            styles.remove(name);
        }
    }

    static disableStyle(type, ownerId = 0) {
        const name = TypeId.get(type);
        CanvasStyles.removeStyleOwner(type, ownerId);
        if(CanvasStyles.hasStyleOwner(name)) {
            return;
        }
        if(!styles.contains(name)) {
            LOG.error("Style does not exist: " + name);
            return;
        }
        if(enabledStyles.contains(name)) {
            enabledStyles.remove(name);
            CanvasRoot.removeElement(name);
        }
    }

    static enableStyle(type, ownerId = 0) {
        const name = TypeId.get(type);
        CanvasStyles.addStyleOwner(type, ownerId);
        if(!styles.contains(name)) {
            LOG.error("Style does not exist: " + name);
            return;
        }
        if(!enabledStyles.contains(name)) {
            enabledStyles.add(name);
            CanvasRoot.addHeaderElement(styles.get(name));
        }
    }


    static addStyleOwner(type, ownerId) {
        const name = TypeId.get(type);
        if(!styleOwners.contains(name)) {
            styleOwners.set(name, new List());
        }
        if(!styleOwners.get(name).contains(ownerId)) {
            styleOwners.get(name).add(ownerId);
        }
    }

    static removeStyleOwner(type, ownerId) {
        const name = TypeId.get(type);
        if(!styleOwners.contains(name)) {
            return;
        }
        styleOwners.get(name).remove(ownerId);
    }

    static hasStyleOwner(type) {
        const name = TypeId.get(type);
        if(!styleOwners.contains(name)) {
            return false;
        }
        return styleOwners.get(name).size() > 0;
    }
}
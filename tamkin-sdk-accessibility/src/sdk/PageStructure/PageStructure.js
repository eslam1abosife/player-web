import {notSelectChildTamkin} from '../../helpers/Globals.js'
class PageStructure {
  GetData = ()=> {
    // Get Links Data
    const links = notSelectChildTamkin(document.querySelectorAll("a")).map((item) => {
      return {
        ele: item,
        text: item.textContent,
      };
    });

    // Get Headings Data
    const headings = notSelectChildTamkin(document.querySelectorAll("h1, h2, h3, h4, h5, h6")).map((item) => {
      return {
        ele: item,
        text: item.textContent,
        tagName: item.localName,
      };
    });

    // Get Landmarks Data
    const landmarks = notSelectChildTamkin(document.querySelectorAll("header, nav, main, aside, section, article, footer, caption, address, blockquote, label")).map((item) => {
      return {
        ele: item,
        text: item.textContent,
        tagName: item.localName,
      };
    });
    
    // Return All Data
    return {
      links: links,
      headings: headings,
      landmarks: landmarks,
    };
  }
}

export default PageStructure;

class PageStructure {
  constructor() {
    this.tag = document.querySelector(`body`);
  }

  GetData = ()=> {
    // Get Links Data
    console.log(this.tag)
    const links = Array.from(this.tag.querySelectorAll("a")).map((item) => {
      return {
        ele: item,
        text: item.textContent,
      };
    });

    // Get Headings Data
    const headings = Array.from(
      this.tag.querySelectorAll("h1, h2, h3, h4, h5, h6")
    ).map((item) => {
      return {
        ele: item,
        text: item.textContent,
        tagName: item.localName,
      };
    });

    // Get Landmarks Data
    const landmarks = Array.from(
      this.tag.querySelectorAll(
        "header",
        "nav",
        "main",
        "aside",
        "section",
        "article",
        "footer",
        "form",
        "search",
        "figure",
      )
    ).map((item) => {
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

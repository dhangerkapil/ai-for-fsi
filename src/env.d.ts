declare namespace App {
  interface Locals {
    // First-use citation order for the page being rendered; set by MDX topic routes for MdxCite.
    citeOrder?: string[];
  }
}

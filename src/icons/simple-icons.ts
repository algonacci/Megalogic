// Local icon pack: astro-icon's hosted icon service now refuses requests,
// so the icons this site uses are vendored as SVG files next to this module.
const icons = import.meta.glob("./simple-icons/*.svg", { as: "raw", eager: true });

export default function (name: string): string | undefined {
  return icons[`./simple-icons/${name}.svg`] as string | undefined;
}

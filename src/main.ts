import "./style.css";
import "igniteui-webcomponents/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/combined.js";

import { IgcGridComponent, IgcColumnComponent } from "@infragistics/igniteui-webcomponents-grids/grids";

const ROWS = 15;
const COLS = 15;
const gridData = Array.from({ length: ROWS }, (_, i) => ({
	id: `item${i}`,
	...Object.fromEntries(
		Array.from({ length: COLS }, (_, idx) => [`col${idx + 1}`, Math.floor(Math.random() * 10)])
	),
}));

const colorColStyles = {
  background: (rowData: any, colKey: string, cellValue: any, rowIndex: number) => {
    if (cellValue < 2) {
      return "#FF367F";
    }
    else if (cellValue < 5) {
      return "#2C7CFF";
    }
    else if (cellValue < 8) {
      return "#2DFF57";
    }
    else {
      return "#C9FF2F";
    }
  },
};

const onColumnInit = (args: CustomEvent<IgcColumnComponent>) => {
  if (args.detail.field != "id") {
    args.detail.cellStyles = colorColStyles;
  }
}

const grid = document.querySelector("#grid1") as IgcGridComponent;
grid.data = gridData;
grid.addEventListener("columnInit", onColumnInit);


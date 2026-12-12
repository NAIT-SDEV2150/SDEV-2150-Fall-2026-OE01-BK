import App from "./App";
import { render,screen  } from "@testing-library/react";
import {test,expect} from "vitest";

test('Check App message on screen',()=>{
render(<App />); // render
let checkMessage = screen.getByText(/Sample application for Unit /i); //find

expect(checkMessage).toBeTruthy(); // assert

});

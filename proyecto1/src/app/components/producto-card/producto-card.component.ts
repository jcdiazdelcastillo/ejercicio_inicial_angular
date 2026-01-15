import { Component } from '@angular/core';

@Component({
  selector: 'app-producto-card',
  templateUrl: './producto-card.component.html',
  styleUrls: ['./producto-card.component.css']
})
export class ProductoCardComponent {
  nombre:string = "Head Radical MP";
  precio:number = 130;
  imagen:string ="https://img.tenniswarehouse-europe.com/watermark/rs.php?path=HMPR-1.jpg&nw=455";

}

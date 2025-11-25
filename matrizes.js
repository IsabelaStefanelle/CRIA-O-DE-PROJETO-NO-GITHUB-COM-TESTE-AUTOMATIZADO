function getCarro(modelo) {

  let lista = veiculos[0]['Carros'];

  for (let i = 0; i < lista.length; i++) {

    let veiculo = lista[i];

    if (veiculo.modelo == modelo) {
      return("modelo: " + veiculo.modelo + " cilindrada: " + veiculo.cilindrada + " marca: " + veiculo.marca + " ano: " + veiculo.ano);
    }
  }
}

function getMoto(modelo) {

  let lista = veiculos[0]['Motos'];

  for (let i = 0; i < lista.length; i++) {

    let veiculo = lista[i];

    if (veiculo.modelo == modelo) {
      return("modelo: " + veiculo.modelo + " cilindrada: " + veiculo.cilindrada + " marca: " + veiculo.marca + " ano: " + veiculo.ano);
    }
  }
}

function getCaminhao(modelo) {

  let lista = veiculos[0]['Caminhoes'];

  for (let i = 0; i < lista.length; i++) {

    let veiculo = lista[i];

    if (veiculo.modelo == modelo) {
      return("modelo: " + veiculo.modelo + " cilindrada: " + veiculo.cilindrada + " marca: " + veiculo.marca + " ano: " + veiculo.ano);
    }
  }
}


const veiculos = [

  {

    Carros: [

      { modelo: "monza", cilindrada: "2000", marca: "chevrolet", ano: "1993" },

      { modelo: "verona", cilindrada: "1800", marca: "ford", ano: "1988" },

      { modelo: "uno", cilindrada: "1000", marca: "fiat", ano: "2010" }

    ],

    Motos: [

      { modelo: "cb 500", cilindrada: "500", marca: "honda", ano: "2020" },

      { modelo: "ninja", cilindrada: "600", marca: "kawasaki", ano: "2018" },

      { modelo: "fazer", cilindrada: "250", marca: "yamaha", ano: "2019" }

    ],

    Caminhoes: [

      { modelo: "volvo fh", cilindrada: "13000", marca: "volvo", ano: "2022" },

      { modelo: "actros", cilindrada: "12000", marca: "mercedes-benz", ano: "2021" },

      { modelo: "constellation", cilindrada: "9000", marca: "vw", ano: "2020" }

    ]

  }

];


module.exports = {getCarro, getMoto, getCaminhao};
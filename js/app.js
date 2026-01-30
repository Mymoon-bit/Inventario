const app = Vue.createApp({
    data() {
        return {
            titulo: "Mi Tiendita Vue",
            mensaje: "Sistema básico de inventario",

            nombre: "",
            precio: null,
            cantidad: null,
            error: false,

            productos: [
                { nombre: "Cuaderno", precio: 25, cantidad: 10 },
                { nombre: "Lápiz", precio: 5, cantidad: 20 }
            ]
        }
    },

    methods: {
        agregarProducto() {
            if (!this.nombre || !this.precio || !this.cantidad) {
                this.error = true;
                return;
            }

            this.error = false;

            this.productos.push({
                nombre: this.nombre,
                precio: this.precio,
                cantidad: this.cantidad
            });

            // Limpiar formulario
            this.nombre = "";
            this.precio = null;
            this.cantidad = null;
        }
    },

    computed: {
        totalUnidades() {
            return this.productos.reduce(
                (total, prod) => total + prod.cantidad, 0
            );
        },

        subtotal() {
            return this.productos.reduce(
                (suma, prod) => suma + (prod.precio * prod.cantidad), 0
            );
        },

        iva() {
            return this.subtotal * 0.16;
        },

        total() {
            return this.subtotal + this.iva;
        }
    }
});

app.mount("#app");

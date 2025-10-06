import http from 'node:http'

const PORT = process.env.PORT || 3000

const routes = {
	'/': (req, res) => {
		res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
		res.end(
			JSON.stringify({
				ok: true,
				message: 'Hello',
				endpoints: ['/', '/health'],
				env: { NODE_ENV: process.env.NODE_ENV || 'development' },
			})
		)
	},
	'/health': (req, res) => {
		res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
		res.end('OK')
	},
}

const server = http.createServer((req, res) => {
	const url = new URL(req.url, `http://${req.headers.host}`)
	const handler =
		routes[url.pathname] ||
		(() => {
			res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' })
			res.end(JSON.stringify({ ok: false, error: 'Not Found' }))
		})
	handler(req, res)
})

server.listen(PORT, () => {
	console.log(`[server] listening on port ${PORT}`)
})

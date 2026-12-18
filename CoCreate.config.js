module.exports = {
	organizationId: "",
	key: "",
	host: "",
	sources: [
		{
			array: "files",
			object: {
				name: "index.html",
				path: "/docs/print/index.html",
				src: "{{./docs/index.html}}",
				host: ["CoCreateJS.com", "general.CoCreateJS.com"],
				directory: "print",
				"content-type": "{{content-type}}",
				public: "true"
			}
		}
	]
};

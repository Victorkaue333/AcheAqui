/** @type {import('next').NextConfig} */
// unpdf e mammoth ficam fora do bundle do webpack e são carregados do node_modules em runtime (ADR-10).
const nextConfig = { output: 'standalone', serverExternalPackages: ['unpdf', 'mammoth'] };
export default nextConfig;

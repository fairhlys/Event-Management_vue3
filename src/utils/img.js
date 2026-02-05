import axios from 'axios';

// 工具函数：从 URL 提取默认文件名（可选，根据需要自定义）
function getFileNameFromUrl(url) {
  const parts = url.split('/');
  const lastPart = parts[parts.length - 1];
  return lastPart.split('?')[0] || 'image';  // 去除查询参数，默认 'image'
}

// 主函数：URL 转 File
async function urlToFile(imageUrl, fileName = null) {
  try {
    // Step 1: 用 Axios 下载图片作为 Blob
    const response = await axios.get(imageUrl, {
      responseType: 'blob',  // 重要：告诉 Axios 返回 Blob 类型
    });

    // Step 2: 获取 MIME 类型（图片格式）
    const mimeType = response.headers['content-type'] || 'image/jpeg';  // 默认 JPEG

    // Step 3: 确定文件名（如果没传，就从 URL 提取）
    const finalFileName = fileName || getFileNameFromUrl(imageUrl);

    // Step 4: 创建 File 对象
    const file = new File([response.data], finalFileName, { type: mimeType });

    return file;
  } catch (error) {
    console.error('图片转换失败:', error);
    throw error;  // 或返回 null，根据需要处理
  }
}
export { urlToFile }

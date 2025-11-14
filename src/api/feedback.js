import axiosInstance from "./client";

async function getFeedbacks() {
    const response = await axiosInstance.get('comments/b54d01ac-9a4b-4f9c-a51f-51f3c24de5e8');
    return response.data;
}

async function addFeedback(data) {
    const response = await axiosInstance.post('comments/b54d01ac-9a4b-4f9c-a51f-51f3c24de5e8', {
        "title": data.title,
        "category": data.category.toUpperCase(),
        "content": data.description
    });
    return response.data;
}

export {
    getFeedbacks,
    addFeedback
}


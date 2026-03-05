import axios from "axios";

const API_BASE_URL = "api/v1/apartment";

const ApartmentApiService = {
    getAllApartments: async () => {
        const response = await axios.get(`${API_BASE_URL}/getAll`);
        return response.data
    },
    createApartment: async (apartment) => {
        const response = await axios.post(`${API_BASE_URL}/create`, apartment)
        return response.data;
    },
    updateApartment: async (apartment) => {
        const response = await axios.put(`${API_BASE_URL}/updateById/${apartment.id}`, apartment);
        return response.data;
    },
    deleteApartment: async (apartmentId) => {
        const response = await axios.delete(`${API_BASE_URL}/deleteById/${apartmentId}`);
        return response.data;
    }   
}

export default ApartmentApiService;
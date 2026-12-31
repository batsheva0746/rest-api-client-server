import { useEffect } from 'react'
import { useState } from 'react'
import Axios from 'axios'
import AddPhotoModal from './AddPhotoModal'
import PhotoView from './PhotoView'
import { demoPhotos } from '../demoData';

const PhotosList = () => {
    const [photos, setPhotos] = useState([])
    const fetchPhotos = async () => {
        try {
            const { data } = await Axios.get('http://localhost:7002/api/photos')
            setPhotos(data)
        }
        catch (err) {
            console.error('Error fetching photos:', err)
            setPhotos(demoPhotos);
        }

    }
    useEffect(() => {
        fetchPhotos()
    }, [])

    if (photos.length === 0)
        return <>
            <AddPhotoModal onPhotoCreated={() => fetchPhotos()} />
            <h1>loading...</h1>
        </>
    return (<>
        <AddPhotoModal onPhotoCreated={() => fetchPhotos()} />
        <PhotoView photos={photos} fetchPhotos={fetchPhotos} />

    </>
    )
}

export default PhotosList
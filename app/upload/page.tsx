'use client'
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form"

type FormValues = {
  name: string;
  image: FileList;
};

const UploadForm = () => {
    const form = useForm<FormValues>({
        defaultValues: {
        name: '',
        },
    });

    const [previewImage, setPreviewImage] = useState('');

    const onSubmit: SubmitHandler<FormValues> = async (data) => {
        const file = data.image?.[0];
        const formData = new FormData();
        formData.append('image', file);
        formData.append('name', data.name);

        const response = await fetch('http://localhost:8000/api/upload', {
            method: 'POST',
            body: formData,
        })

        const result = await response.json();

    }

    return <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormField control={form.control} name="image"
            render={({ field }) => (
                <FormItem >
                    <FormLabel>Upload File</FormLabel>
                    <FormControl
                    >
                        <Input type="file"
                        accept="image/*"
                        onChange={(e) => {
                            const files = e.target.files;
                            if(files && files[0]){
                                field.onChange(files);
                                setPreviewImage(URL.createObjectURL(files[0]));
                            }
                        }}
                        />
                    </FormControl>
                    <FormMessage/>
                </FormItem>
            )}
            />

            <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                        <Input type="text" placeholder="Enter title" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />

            <Button type="submit" >Upload</Button>

            {previewImage && (
          <div>
            <p>Preview:</p>
            <img src={previewImage} alt="Preview" className="w-48" />
          </div>
        )}

        </form>
    </Form>
}

export default UploadForm;
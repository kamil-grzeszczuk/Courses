import React, { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import { type Course } from "../types/Course";
import { type CourseInput } from "../types/CourseInput";
import { useNavigate } from "react-router-dom";

interface CourseFormProps {
    mode: "add" | "edit";
    initialData?: Course;
    onSubmit: (data: CourseInput) => void;
}

export default function CourseForm({ mode, initialData, onSubmit }: CourseFormProps) {
    const [title, setTitle] = useState(initialData?.title ?? "");
    const [description, setDescription] = useState(initialData?.description ?? "");
    const [duration, setDuration] = useState(initialData?.duration ?? 1);
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ title, description, duration });
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3, maxWidth: 500 }}
        >
            <TextField
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />

            <TextField
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                multiline
            />

            <TextField
                label="Duration (min)"
                type="number"
                slotProps={{
                    htmlInput: {
                        min: 1,
                    }
                }}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                required
            />

            {mode === "edit" && (
                <>
                    <TextField
                        label="Status"
                        value={initialData?.status ?? ""}
                        disabled
                    />

                    <TextField
                        label="Created At"
                        value={initialData?.createdAt ?? ""}
                        disabled
                    />

                    <TextField
                        label="Published Date"
                        value={initialData?.publishDate ?? ""}
                        disabled
                    />
                </>
            )}

            <Button type="submit" variant="contained">
                {mode === "add" ? "Add Course" : "Save Changes"}
            </Button>
            <Button variant="outlined" color="secondary" onClick={() => navigate(-1)}>Return</Button>
        </Box>
    );
}
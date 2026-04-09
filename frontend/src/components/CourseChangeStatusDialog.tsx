import { useState } from "react";
import {
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Tooltip,
    FormControl,
    InputLabel,
    Select,
    MenuItem
} from "@mui/material";
import type { Course } from "../types/Course";
import { STATUS_OPTIONS } from "../types/CourseStatus";
import { changeStatus } from "../api/courses";

interface ChangeStatusProps {
    course: Course;
    onStatusChanged: () => void;
}

export default function StatusAction({ course, onStatusChanged }: ChangeStatusProps) {
    const [open, setOpen] = useState(false);
    const [newStatus, setNewStatus] = useState(course.status);

    const isArchived = course.status === "ARCHIVED";

    const handleOpen = () => {
        if (!isArchived) {
            setNewStatus(course.status);
            setOpen(true);
        }
    };

    const handleClose = () => setOpen(false);

    const handleConfirm = async () => {
        changeStatus(course.id, newStatus).then(() => onStatusChanged());
        handleClose();
    };

    return (
        <>
            <Tooltip
                title={
                    isArchived
                        ? "Cannot change status when course is ARCHIVED"
                        : "Change status"
                }
            >
                <span>
                    <Button
                        variant="contained"
                        disabled={isArchived}
                        onClick={handleOpen}
                    >
                        Change status
                    </Button>
                </span>
            </Tooltip>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Change status</DialogTitle>

                <DialogContent sx={{ mt: 2 }}>
                    <FormControl fullWidth  margin="normal">
                        <InputLabel id="status-label">Status</InputLabel>
                        <Select
                            labelId="status-label"
                            value={newStatus}
                            label="Status"
                            onChange={(e) => setNewStatus(e.target.value)}
                        >
                            {STATUS_OPTIONS.map((s) => (
                                <MenuItem key={s} value={s}>
                                    {s}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button variant="contained" onClick={handleConfirm}>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

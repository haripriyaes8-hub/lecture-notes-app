import { useEffect, useState } from "react";
import {
  Container, Typography, Grid, Card, CardContent, CardActionArea, Box, Button,
  Chip, TextField, InputAdornment, Stack, IconButton, Tooltip,
} from "@mui/material";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { lectureService } from "../services/api";
import { useToast } from "../context/ToastContext";

const statusColor = { completed: "success", processing: "warning", failed: "error" };

const DashboardPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [lectures, setLectures] = useState([]);
  const [search, setSearch] = useState("");

  const loadLectures = async () => {
    try {
      const { data } = await lectureService.getAll();
      setLectures(data);
    } catch {
      showToast("Could not load your lectures", "error");
    }
  };

  useEffect(() => {
    loadLectures();
  }, []);

  const handleDelete = async (id) => {
    try {
      await lectureService.remove(id);
      setLectures((prev) => prev.filter((l) => l._id !== id));
      showToast("Lecture deleted");
    } catch {
      showToast("Could not delete lecture", "error");
    }
  };

  const filtered = lectures.filter((l) =>
    l.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
        Welcome back, {user?.name?.split(" ")[0]} 👋
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Here's everything you've turned into notes so far.
      </Typography>

      {/* Quick actions */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardActionArea component={Link} to="/upload" sx={{ p: 2 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <UploadFileOutlinedIcon color="primary" fontSize="large" />
                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>Upload a lecture</Typography>
                  <Typography variant="body2" color="text.secondary">Audio or live recording</Typography>
                </Box>
              </Stack>
            </CardActionArea>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600}>Total lectures</Typography>
              <Typography variant="h4" color="primary.main" fontWeight={700}>
                {lectures.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600}>Completed</Typography>
              <Typography variant="h4" color="success.main" fontWeight={700}>
                {lectures.filter((l) => l.status === "completed").length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search + list */}
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={2} sx={{ mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>Recent lectures</Typography>
        <TextField
          size="small"
          placeholder="Search previous lectures..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchOutlinedIcon fontSize="small" /></InputAdornment> }}
          sx={{ minWidth: { sm: 280 } }}
        />
      </Stack>

      {filtered.length === 0 ? (
        <Card sx={{ p: 6, textAlign: "center" }}>
          <DescriptionOutlinedIcon sx={{ fontSize: 48, color: "text.disabled", mb: 1 }} />
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            No lectures yet. Upload your first one to get started.
          </Typography>
          <Button variant="contained" component={Link} to="/upload">Upload Lecture</Button>
        </Card>
      ) : (
        <Grid container spacing={2}>
          {filtered.map((lecture) => (
            <Grid item xs={12} sm={6} md={4} key={lecture._id}>
              <Card>
                <CardActionArea
                  onClick={() => navigate(`/results/${lecture._id}`)}
                  sx={{ p: 2, height: "100%" }}
                >
                  <Stack spacing={1}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Chip
                        label={lecture.status}
                        size="small"
                        color={statusColor[lecture.status] || "default"}
                        sx={{ textTransform: "capitalize" }}
                      />
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(lecture._id);
                          }}
                        >
                          <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                    <Typography variant="subtitle1" fontWeight={600} noWrap>
                      {lecture.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {new Date(lecture.uploadedAt).toLocaleDateString()}
                    </Typography>
                  </Stack>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default DashboardPage;

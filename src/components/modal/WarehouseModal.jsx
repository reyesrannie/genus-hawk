import React, { useEffect } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
  TextField as MuiTextField,
} from "@mui/material";
import SwapHorizontalCircleOutlinedIcon from "@mui/icons-material/SwapHorizontalCircleOutlined";
import DoDisturbAltOutlinedIcon from "@mui/icons-material/DoDisturbAltOutlined";
import CloseIcon from "@mui/icons-material/Close";

import { useDispatch, useSelector } from "react-redux";
import { resetModal } from "../../services/server/slice/modalSlice";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import "../styles/ChangePassword.scss";
import rolesImage from "../../assets/svg/roles.svg";
import AppTextBox from "../custom/AppTextBox";

import { objectError } from "../../services/functions/errorResponse";
import { useSnackbar } from "notistack";
import defaultSchema from "../schema/defaultSchema";
import {
  useCreateWarehouseMutation,
  useUpdateWarehouseMutation,
} from "../../services/server/api/warehouseAPI";

import AppPrompt from "../custom/AppPrompt";
import warningImg from "../../assets/svg/warning.svg";
import {
  resetPrompt,
  setWarning,
} from "../../services/server/slice/promptSlice";
import { useMaterialsQuery } from "../../services/server/api/materialsAPI";
import Autocomplete from "../custom/AutoComplete";

const WarehouseModal = () => {
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const warehouseModal = useSelector((state) => state.modal.warehouseModal);
  const warehouse = useSelector((state) => state.modal.warehouse);
  const warning = useSelector((state) => state.prompt.warning);

  const { data: materialData, isLoading: loadingMaterial } = useMaterialsQuery({
    status: "active",
    pagination: "none",
  });

  const [createWarehouse, { isLoading: loadingCreate }] =
    useCreateWarehouseMutation();
  const [updateWarehouse, { isLoading: loadingUpdate }] =
    useUpdateWarehouseMutation();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(defaultSchema),
    defaultValues: {
      code: "",
      name: "",
      material: [],
    },
  });

  const submitHandler = async (submitData) => {
    const payload = {
      code: submitData?.code,
      name: submitData?.name,
      material: submitData?.material?.map((m) => m.id),
      id: warehouse !== null ? warehouse?.id : null,
    };
    try {
      const res =
        warehouse === null
          ? await createWarehouse(payload).unwrap()
          : await updateWarehouse(payload).unwrap();

      enqueueSnackbar(res?.message, { variant: "success" });
      dispatch(resetModal());
      reset();
    } catch (error) {
      objectError(error, setError, enqueueSnackbar);
    }
  };

  useEffect(() => {
    if (warehouse !== null) {
      Object.entries(warehouse).forEach(([key, value]) => setValue(key, value));
    } else {
      reset();
    }
  }, [warehouse]);

  return (
    <Dialog
      open={warehouseModal}
      onClose={() => {
        dispatch(setWarning(true));
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minWidth: "350px",
          justifyContent: "center",
        }}
      >
        <Stack position={"absolute"} top={0} right={2}>
          <IconButton onClick={() => dispatch(setWarning(true))}>
            <CloseIcon sx={{ fontSize: "20px" }} />
          </IconButton>
        </Stack>
        <img
          src={rolesImage}
          alt="warehouse"
          draggable="false"
          className="password-change-modal-image"
        />
        <Typography fontWeight="700">Warehouse</Typography>
      </DialogTitle>
      <form onSubmit={handleSubmit(submitHandler)}>
        <DialogContent>
          <Stack gap={1.3}>
            <AppTextBox
              control={control}
              name="code"
              label="Code"
              error={Boolean(errors?.code)}
              helperText={errors?.code?.message}
            />
            <AppTextBox
              control={control}
              name="name"
              label="Name"
              error={Boolean(errors?.name)}
              helperText={errors?.name?.message}
            />
            <Autocomplete
              multiple
              loading={loadingMaterial}
              control={control}
              name={"material"}
              options={materialData?.result || []}
              getOptionLabel={(option) => `${option.code} - ${option?.name}`}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionDisabled={(option) => {
                const selectedValues = watch("material") || [];
                return selectedValues.some((item) => item.id === option.id);
              }}
              sx={{
                "& .MuiInputBase-root": {
                  minHeight:
                    watch("material")?.length === 0
                      ? 40
                      : "var(--input-min-height)",
                },
              }}
              renderInput={(params) => (
                <MuiTextField
                  {...params}
                  label="Feeds"
                  size="small"
                  variant="outlined"
                  error={Boolean(errors.material)}
                  helperText={errors.material?.message}
                />
              )}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Stack
            display="flex"
            flexDirection="row"
            gap={1}
            alignSelf={"flex-end"}
            padding={2}
          >
            <Button
              type="submit"
              disabled={watch("code") === "" || watch("name") === ""}
              className="change-password-button"
              loading={loadingCreate || loadingUpdate}
              loadingPosition="start"
              startIcon={<SwapHorizontalCircleOutlinedIcon />}
              variant="contained"
              size="small"
              color="success"
            >
              {warehouse === null ? "Submit" : "Update"}
            </Button>
            <Button
              className="change-password-button"
              disabled={loadingCreate || loadingUpdate}
              onClick={() => {
                dispatch(setWarning(true));
              }}
              loadingPosition="start"
              startIcon={<DoDisturbAltOutlinedIcon />}
              variant="contained"
              size="small"
              color="error"
            >
              Cancel
            </Button>
          </Stack>
        </DialogActions>
      </form>

      <AppPrompt
        open={warning}
        image={warningImg}
        title={`Warning`}
        message={`All changes that have not been saved will be discarded upon closing.`}
        confirmButton={`Yes, Close it!`}
        cancelButton={`No, Keep it! `}
        confirmOnClick={() => {
          dispatch(resetPrompt());
          reset();
          dispatch(resetModal());
        }}
      />
    </Dialog>
  );
};

export default WarehouseModal;

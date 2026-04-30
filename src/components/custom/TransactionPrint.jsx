import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetModal } from "../../services/server/slice/modalSlice";
import { useReactToPrint } from "react-to-print";
import logoRdf from "../../assets/logoRdf.png";

import LocalPrintshopOutlinedIcon from "@mui/icons-material/LocalPrintshopOutlined";

import CloseIcon from "@mui/icons-material/Close";
import DoneOutlinedIcon from "@mui/icons-material/DoneOutlined";
import KeyboardReturnOutlinedIcon from "@mui/icons-material/KeyboardReturnOutlined";
import ThumbDownOffAltOutlinedIcon from "@mui/icons-material/ThumbDownOffAltOutlined";

import TableGrid from "./TableGrid";
import dayjs from "dayjs";
import { useApproveOrderMutation } from "../../services/server/api/approverAPI";
import { singleError } from "../../services/functions/errorResponse";
import { enqueueSnackbar } from "notistack";
import CreateOrderPrompt from "./CreateOrderPrompt";
import {
  setArchive,
  setPayloadData,
  setReset,
} from "../../services/server/slice/promptSlice";
import { useServeOrderMutation } from "../../services/server/api/orderTakerAPI";

const TransactionPrint = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.userData);
  const access = user?.role?.access_permission?.map((item) => item?.trim());
  const printableModal = useSelector((state) => state.modal.printableModal);
  const ordering = useSelector((state) => state.modal.ordering);
  const mapOrder = { data: ordering?.order };
  const contentRef = useRef();

  const createOrdering = useSelector((state) => state.modal.createOrdering);
  const updateOrdering = useSelector((state) => state.modal.updateOrdering);
  const approveOrdering = useSelector((state) => state.modal.approveOrdering);
  const serveOrdering = useSelector((state) => state.modal.serveOrdering);

  const [approveOrder, { isLoading: loadingApprove }] =
    useApproveOrderMutation();

  const [serveOrder, { isLoading: loadingServe }] = useServeOrderMutation();

  const header = [
    { name: "No.", type: "index" },
    {
      name: "Item",
      type: "order-print",

      children: [
        {
          value: "material",
          child: "code",
          orderBy: 1,
        },
        {
          value: "material",
          child: "name",
          orderBy: 2,
        },
      ],
    },
    { name: "Qty.", value: "quantity" },

    {
      name: "Uom",
      value: "uom",
      child: "code",
      type: "parent",
    },

    { name: "Remarks", value: "remarks" },
  ];

  const reactToPrintFn = useReactToPrint({ contentRef });

  const handleApprove = async () => {
    try {
      const res = await approveOrder({ id: ordering?.id }).unwrap();
      enqueueSnackbar(res?.message, { variant: "success" });
      dispatch(resetModal());
    } catch (error) {
      singleError(error, enqueueSnackbar);
    }
  };

  const handleServe = async () => {
    try {
      const res = await serveOrder({ id: ordering?.id }).unwrap();
      enqueueSnackbar(res?.message, { variant: "success" });
      dispatch(resetModal());
    } catch (error) {
      singleError(error, enqueueSnackbar);
    }
  };

  return (
    <Dialog
      open={printableModal}
      onClose={() => dispatch(resetModal())}
      sx={{
        "& .MuiDialog-paper": {
          maxWidth: "unset",
          width: "800px",
        },
      }}
    >
      <DialogContent ref={contentRef}>
        <Stack position={"absolute"} top={0} right={2}>
          <IconButton onClick={() => dispatch(resetModal())}>
            <CloseIcon
              sx={{
                fontSize: "20px",
                "@media print": {
                  display: "none",
                },
              }}
            />
          </IconButton>
        </Stack>
        <Stack flexDirection={"row"} justifyContent={"space-between"} mb={2}>
          <Stack>
            <img
              src={logoRdf}
              style={{
                width: "100px",
              }}
            />
          </Stack>
          <Stack>
            <Typography
              fontSize={"16px"}
              fontWeight={700}
              sx={{
                textTransform: "uppercase",
              }}
            >
              Material Issuance Request
            </Typography>
            <Typography fontSize={"10px"}>
              {`MIR No: ${ordering?.id}`}
            </Typography>
          </Stack>
        </Stack>
        <Stack flexDirection={"row"} justifyContent={"space-between"} mb={2}>
          <Stack gap={0.3}>
            <Stack flexDirection={"row"} gap={0.5}>
              <Typography
                fontSize={"12px"}
                fontWeight={700}
                sx={{
                  textTransform: "capitalize",
                }}
              >
                Requested By:
              </Typography>
              <Typography
                fontSize={"12px"}
                sx={{
                  textTransform: "capitalize",
                }}
              >
                {ordering?.requestor?.name?.toLowerCase()}
              </Typography>
            </Stack>

            {ordering?.updated_by !== null && (
              <Stack flexDirection={"row"} gap={0.5} alignItems={"center"}>
                <Typography fontSize={"12px"} fontWeight={700}>
                  Updated By:
                </Typography>
                <Typography
                  fontSize={"12px"}
                  sx={{
                    textTransform: "capitalize",
                  }}
                  color="warning"
                >
                  {ordering?.updated_by?.toLowerCase()}
                </Typography>
              </Stack>
            )}

            <Stack flexDirection={"row"} gap={0.5} alignItems={"center"}>
              <Typography fontSize={"12px"} fontWeight={700}>
                Status:
              </Typography>
              <Typography
                fontSize={"12px"}
                sx={{
                  color:
                    {
                      pending: "#92400E",
                      approved: "#065F46",
                      served: "#1E40AF",
                    }[ordering?.status?.toLowerCase()] || "#A0A0A0",
                  textTransform: "capitalize",
                }}
              >
                {ordering?.status?.toLowerCase()}
              </Typography>
            </Stack>

            <Stack flexDirection={"row"} gap={0.5}>
              <Typography
                fontSize={"12px"}
                fontWeight={700}
                sx={{
                  textTransform: "capitalize",
                }}
              >
                Keyword:
              </Typography>
              <Typography
                fontSize={"12px"}
                sx={{
                  textTransform: "capitalize",
                }}
              >
                {ordering?.keyword?.code?.toLowerCase()}
              </Typography>
            </Stack>

            <Stack>
              <Typography
                fontSize={"12px"}
                fontWeight={700}
                sx={{
                  textTransform: "capitalize",
                }}
              >
                Date information
              </Typography>
              <Stack flexDirection={"row"} gap={0.5}>
                <Typography fontSize={"8px"}>Ordered at</Typography>
                <Typography fontSize={"8px"} fontWeight={700}>
                  {dayjs(ordering?.date_orderd).format("MMMM DD, YYYY")}
                </Typography>
              </Stack>
              <Stack flexDirection={"row"} gap={0.5}>
                <Typography fontSize={"8px"}>Needed on</Typography>
                <Typography fontSize={"8px"} fontWeight={700}>
                  {dayjs(ordering?.date_needed).format("MMMM DD, YYYY")}
                </Typography>
              </Stack>
            </Stack>
          </Stack>
          <Stack
            bgcolor={"#F4F6F8"}
            flexDirection={"row"}
            gap={1}
            padding={1}
            borderRadius={2}
          >
            <Divider
              orientation="vertical"
              flexItem
              sx={{
                backgroundColor: "#3F51B5",
                width: "12px",
                ml: 1,
              }}
            />
            <Stack
              sx={{
                minWidth: "300px",
              }}
            >
              <Typography fontSize={"14px"} fontWeight={700} color="#1F2937">
                Charging
              </Typography>
              <Typography
                fontSize={"10px"}
                fontWeight={700}
                color="#111827"
              >{`${ordering?.charging?.code} - ${ordering?.charging?.name}`}</Typography>
              <Typography
                fontSize={"8px"}
                color="#4B5563"
              >{`Company: ${ordering?.company?.code} - ${ordering?.company?.name}`}</Typography>
              <Typography
                fontSize={"8px"}
                color="#4B5563"
              >{`Business Unit: ${ordering?.business_unit?.code} - ${ordering?.business_unit?.name}`}</Typography>
              <Typography
                fontSize={"8px"}
                color="#4B5563"
              >{`Department: ${ordering?.department?.code} - ${ordering?.department?.name}`}</Typography>
              <Typography
                fontSize={"8px"}
                color="#4B5563"
              >{`Unit: ${ordering?.department_unit?.code} - ${ordering?.department_unit?.name}`}</Typography>
              <Typography
                fontSize={"8px"}
                color="#4B5563"
              >{`Sub Unit: ${ordering?.sub_unit?.code} - ${ordering?.sub_unit?.name}`}</Typography>
              <Typography
                fontSize={"8px"}
                color="#4B5563"
              >{`Location: ${ordering?.location?.code} - ${ordering?.location?.name}`}</Typography>
            </Stack>
          </Stack>
        </Stack>

        <TableGrid header={header} items={mapOrder} />
        <Typography fontSize={"10px"} fontWeight={700}>
          MIS-FRM-19-2001
        </Typography>
      </DialogContent>
      <DialogActions
        sx={{
          "@media print": {
            display: "none",
          },
        }}
      >
        {approveOrdering && (
          <Stack flexDirection={"row"} gap={1}>
            <Button
              color="success"
              variant="contained"
              onClick={handleApprove}
              startIcon={<DoneOutlinedIcon />}
              size="small"
              loading={loadingApprove}
            >
              Approve
            </Button>

            <Button
              color="warning"
              variant="contained"
              onClick={() => {
                dispatch(setPayloadData(ordering));
                dispatch(setReset(true));
              }}
              startIcon={<DoneOutlinedIcon />}
              size="small"
            >
              Return
            </Button>
            <Button
              color="error"
              variant="contained"
              onClick={() => {
                dispatch(setPayloadData(ordering));
                dispatch(setArchive(true));
              }}
              startIcon={<DoneOutlinedIcon />}
              size="small"
            >
              Reject
            </Button>
          </Stack>
        )}
        {serveOrdering && (
          <Stack flexDirection={"row"} gap={1}>
            <Button
              color="success"
              variant="contained"
              onClick={handleServe}
              startIcon={<DoneOutlinedIcon />}
              size="small"
              loading={loadingServe}
            >
              Done
            </Button>
          </Stack>
        )}
        {access?.includes("printing") && (
          <Button
            color="info"
            startIcon={<LocalPrintshopOutlinedIcon />}
            onClick={reactToPrintFn}
            variant="contained"
            size="small"
          >
            Print
          </Button>
        )}
      </DialogActions>
      <CreateOrderPrompt />
    </Dialog>
  );
};

export default TransactionPrint;
